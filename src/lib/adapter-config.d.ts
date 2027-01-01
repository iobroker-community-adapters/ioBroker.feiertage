// This file extends the AdapterConfig type from "@iobroker/types"

// Augment the globally declared type ioBroker.AdapterConfig
declare global {
    namespace ioBroker {
        interface AdapterConfig {
            // One entry for each holiday, e.g. enable_neujahr. If it is missing, the default of the list counts.
            [key: `enable_${string}`]: boolean | 'true' | 'false' | undefined;
            // Write the names without the text in brackets
            hideComments?: boolean;
        }
    }
}

// this is required so the above AdapterConfig is found by TypeScript / type checking
export {};
