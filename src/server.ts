// src/server.ts
import { buildApp } from './app';

const app = buildApp();

app.listen({ port: 3000 }).then(() => {
            console.log('Server running');
});  