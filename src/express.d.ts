import type { auth } from "./src/lib/auth.js";

declare global {
    namespace Express {
        interface Request {
            user?: typeof auth.$Infer.Session.user;
            session?: typeof auth.$Infer.Session.session;
        }
    }
}

export {};
