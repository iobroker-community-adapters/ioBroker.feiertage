// This file extends the AdapterConfig type from "@iobroker/types"

// Augment the globally declared type ioBroker.AdapterConfig
declare global {
    namespace ioBroker {
        interface AdapterConfig {
            // One entry for each holiday, e.g. enable_neujahr. Missing until the settings are saved for the first time.
            [key: `enable_${string}`]: boolean | 'true' | 'false' | undefined;
        }
    }
}

// this is required so the above AdapterConfig is found by TypeScript / type checking
export {};
