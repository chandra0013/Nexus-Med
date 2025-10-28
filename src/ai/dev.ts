import { config } from 'dotenv';
config();

import '@/ai/flows/answer-report-questions-with-chatbot.ts';
import '@/ai/flows/generate-medication-report.ts';
import '@/ai/flows/follow-up-questions-about-report.ts';