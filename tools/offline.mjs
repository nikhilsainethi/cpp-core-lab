// Opaque offline documents may lack Web Crypto. The compiler uses SHA-256
// for asset integrity. Keep that check effective even in a standalone file.
import { sha256 } from "@noble/hashes/sha2.js";

if (!self.crypto.subtle) {
  Object.defineProperty(self.crypto, "subtle", {
    value: {
      async digest(algorithm, input) {
        if (algorithm !== "SHA-256") throw Error("Only SHA-256 is available offline.");
        const bytes = ArrayBuffer.isView(input)
          ? new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
          : new Uint8Array(input);
        return sha256(bytes).buffer;
      },
    },
  });
}
