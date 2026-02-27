import { z } from "zod";
import { MatchSchema } from "./index";

describe("Match Logic Validation", () => {
    it("should successfully validate a correct Match object", () => {
        const validMatch = {
            id: "a1b2c3d4-a1b2-c3d4-a1b2-c3d4a1b2c3d4",
            entity_id: "e1e2e3e4-e1e2-e3e4-e1e2-e3e4e1e2e3e4",
            sanctions_entry_id: "s1s2s3s4-s1s2-s3s4-s1s2-s3s4s1s2s3s4",
            score: 0.95,
            method: "VECTOR_SIMILARITY",
            review_state: "NEEDS_REVIEW",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        expect(() => MatchSchema.parse(validMatch)).not.toThrow();
    });

    it("should fail validation for incorrect review state", () => {
        const invalidMatch = {
            id: "a1b2c3d4-a1b2-c3d4-a1b2-c3d4a1b2c3d4",
            entity_id: "e1e2e3e4-e1e2-e3e4-e1e2-e3e4e1e2e3e4",
            sanctions_entry_id: "s1s2s3s4-s1s2-s3s4-s1s2-s3s4s1s2s3s4",
            score: 0.95,
            method: "VECTOR_SIMILARITY",
            review_state: "UNKNOWN_STATE", // INVALID
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        };

        expect(() => MatchSchema.parse(invalidMatch)).toThrow();
    });
});
