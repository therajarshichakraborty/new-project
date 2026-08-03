import { log } from 'console';
import express from 'express';
const app = express();
app.get('/', (res, req) => {
    req.send("hello");
});
app.listen(8080, () => {
    log(`server is listen to the port http://localhost:${8080}`);
});
//# sourceMappingURL=index.js.map