import { z } from "zod";

export const EntityTypeSchema = z.enum(["PERSON", "ORGANIZATION", "UNKNOWN"]);

export const EntitySchema = z.object({
    id: z.string().uuid(),
    name: z.string(),
    type: EntityTypeSchema,
    origin_country: z.string().length(2).optional(),
    ingestion_run_id: z.string().uuid().optional(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export type Entity = z.infer<typeof EntitySchema>;

export const IdentifierSchema = z.object({
    id: z.string().uuid(),
    entity_id: z.string().uuid(),
    type: z.string(),
    value: z.string(),
    created_at: z.string().datetime(),
});

export type Identifier = z.infer<typeof IdentifierSchema>;

export const RelationshipTypeSchema = z.enum(["OWNER", "DIRECTOR", "CONTROLLER", "OTHER"]);

export const RelationshipSchema = z.object({
    id: z.string().uuid(),
    from_entity_id: z.string().uuid(),
    to_entity_id: z.string().uuid(),
    type: RelationshipTypeSchema,
    percentage: z.number().nullable().optional(),
    created_at: z.string().datetime(),
});

export type Relationship = z.infer<typeof RelationshipSchema>;

export const SanctionsEntrySchema = z.object({
    id: z.string().uuid(),
    original_id: z.string().optional(),
    name: z.string(),
    aliases: z.array(z.string()).optional(),
    birth_date: z.string().optional(), // 'YYYY-MM-DD'
    nationality: z.string().length(2).optional(),
    list_source: z.string(),
    dataset_id: z.string().optional(),
    ingestion_run_id: z.string().uuid().optional(),
    embeding: z.array(z.number()).optional(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export type SanctionsEntry = z.infer<typeof SanctionsEntrySchema>;

export const ReviewStateSchema = z.enum(["NEEDS_REVIEW", "CONFIRMED", "REJECTED"]);

export const MatchSchema = z.object({
    id: z.string().uuid(),
    entity_id: z.string().uuid(),
    sanctions_entry_id: z.string().uuid(),
    score: z.number(),
    method: z.string(),
    review_state: ReviewStateSchema,
    review_notes: z.string().nullable().optional(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export type Match = z.infer<typeof MatchSchema>;

export const EvidenceSchema = z.object({
    id: z.string().uuid(),
    object_id: z.string().uuid(),
    object_type: z.enum(["ENTITY", "MATCH", "RELATIONSHIP", "SANCTIONS_ENTRY"]),
    source_uri: z.string(),
    source_type: z.string(),
    hash: z.string().optional(),
    ingestion_root_id: z.string().uuid().optional(),
    ingested_at: z.string().datetime(),
});

export type Evidence = z.infer<typeof EvidenceSchema>;
