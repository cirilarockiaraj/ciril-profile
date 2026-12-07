import resume from '../public/resume.md';
import {createChatHandler} from './chat.mjs';
export default {fetch: (request,env) => createChatHandler(resume)(request,env)};
