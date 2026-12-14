// Deterministic C++20 scheduler for the Wasm guest. Each worker owns a
// coroutine frame. No host threads or OS locks are involved.
#include <coroutine>
#include <atomic>
#include <tuple>
#include <functional>
namespace corelab_threads {
using pause = std::suspend_always;
struct task {
    struct promise_type {
        task get_return_object() { return {std::coroutine_handle<promise_type>::from_promise(*this)}; }
        pause initial_suspend() { return {}; }
        pause final_suspend() noexcept { return {}; }
        void return_void() {}
        void unhandled_exception() { std::abort(); }
    };
    std::coroutine_handle<promise_type> frame{};
};
struct mutex { int owner = -1; };
struct slot {
    task job{};
    int waiting = -1;
    mutex* gate = nullptr;
    bool done = false;
    int lastLine = 1;
};
inline slot workers[9];
inline int current=0, total=1, status=0;
inline void begin(int line, const char* action, const char* name="", int target=-1) {
    workers[current].lastLine=line;
    corelab_trace::start(-1);
    std::fprintf(stderr,"|#~%d~%s~%d~%d|!~~~~%s",current,action,line,target,name);
}
inline void event(int line, const char* action, const char* name="", int target=-1) {
    begin(line,action,name,target);
    corelab_trace::end();
}
inline void stop(int line, const char* reason) {
    event(line,reason);
    std::exit(2);
}
struct thread {
    int id;
    bool joined=false;
    template<class F, class... Args>
    explicit thread(int line, const char* name, F&& fn, Args&&... args) {
        if(total>=9) stop(line,"capacity");
        id=total++;
        // Keep the worker closure and decayed arguments alive across suspensions.
        auto* bound=new std::tuple<std::decay_t<F>, std::decay_t<Args>...>(std::forward<F>(fn), std::forward<Args>(args)...);
        workers[id].job=std::apply([](auto& f, auto&... xs) {
            return std::invoke(f, std::move(xs)...);
        }, *bound);
        event(line,"spawn",name,id);
    }
    thread(const thread&)=delete;
    ~thread(){ if(!joined) stop(workers[current].lastLine,"unjoined"); }
};
inline bool joining(thread& t, int line, const char* name) {
    if (t.joined) stop(line,"joined");
    if(!workers[t.id].done) {
        workers[current].waiting=t.id;
        event(line,"waitJoin",name,t.id);
        return false;
    }
    t.joined=true;
    event(line,"join",name,t.id);
    return true;
}
inline bool acquire(mutex& m,int line,const char* name) {
    if(m.owner!=-1) {
        workers[current].gate=&m;
        event(line,"blocked",name,m.owner);
        return false;
    }
    m.owner=current;
    event(line,"lock",name,current);
    return true;
}
inline void release(mutex& m,int line,const char* name) {
    if(m.owner!=current) stop(line,"invalidUnlock");
    m.owner=-1; event(line,"unlock",name);
}
struct guard {
    mutex& m; int line; const char* name;
    ~guard(){release(m,line,name);}
};
template<typename T> void watch(const char* name, const T& value) {
    corelab_trace::watch(name,value);
}
template<typename T> void watch(const char* name, const std::atomic<T>& value) {
    std::fprintf(stderr,"|%s~%p~atomic~~",name,(const void*)&value);
    corelab_trace::scalar(value.load());
}
inline bool runnable(int id){
    auto& w=workers[id];
    return !w.done && (w.waiting<0 || workers[w.waiting].done)
        && (!w.gate || w.gate->owner==-1);
}
inline int run(task root,int schedule){
    workers[0].job=root;
    int cursor=0;
    for(;;){
        int id=-1;
        // First let main launch the workers. Then either rotate after each
        // pause, or prefer one runnable worker until it blocks or finishes.
        if(runnable(0)) id=0;
        else for(int i=0;i<total;i++){
            int candidate = schedule==1 ? i : schedule==2 ? total-1-i : (cursor+i)%total;
            if(runnable(candidate)){ id=candidate; break; }
        }
        if(id<0){
            if(workers[0].done) return status;
            stop(workers[current].lastLine,"deadlock");
        }
        cursor=id+1;
        current=id;
        auto& w=workers[id];
        w.waiting=-1; w.gate=nullptr;
        w.job.frame.resume();
        if(w.job.frame.done()){
            w.done=true;
            event(w.lastLine,"finish","",id);
            w.job.frame.destroy();
        }
    }
}
}
