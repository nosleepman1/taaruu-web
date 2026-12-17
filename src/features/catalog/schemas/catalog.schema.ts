import { z } from 'zod';

export const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  fr: z.string().min(1),
});

export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const SkillItemSchema = z.object({
  id: z.string().min(1),
  domain: z.enum(['core', 'frontend']),
  stacks: z.array(z.string()).min(1),
  title: LocalizedTextSchema,
  summary: LocalizedTextSchema,
  rules: z.object({
    en: z.array(z.string()).min(1),
    fr: z.array(z.string()).min(1),
  }),
  hasReference: z.boolean(),
});

export type SkillItem = z.infer<typeof SkillItemSchema>;

export const AgentItemSchema = z.object({
  id: z.string().min(1),
  role: LocalizedTextSchema,
  description: LocalizedTextSchema,
  stacks: z.array(z.string()).min(1),
  tools: z.array(z.string()).min(1),
});

export type AgentItem = z.infer<typeof AgentItemSchema>;

export const ProfileItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: LocalizedTextSchema,
  skillsCount: z.number().int().positive(),
  agentsCount: z.number().int().positive(),
});

export type ProfileItem = z.infer<typeof ProfileItemSchema>;

export const HookItemSchema = z.object({
  id: z.string().min(1),
  event: z.enum(['SessionStart', 'PreToolUse']),
  enforcement: z.enum(['CONTEXT', 'DENY / ASK', 'SAFEGUARD']),
  summary: LocalizedTextSchema,
});

export type HookItem = z.infer<typeof HookItemSchema>;

export const CliCommandItemSchema = z.object({
  command: z.string().min(1),
  summary: LocalizedTextSchema,
  example: z.string().min(1),
});

export type CliCommandItem = z.infer<typeof CliCommandItemSchema>;
