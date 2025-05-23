// src/utils/loadWorldData.ts
export async function loadWorldData(data: string): Promise<any> {
    return new Promise((resolve) => {
        const exports: any = {};
        const factory = (sources: any) => {
            resolve(sources.world);
        };

        // Simulate the UMD wrapper
        (function(root: any, factoryFn: (exports: any) => void) {
            factoryFn(exports);
        })(window, factory);

        // Create a new function to extract the world data
        const script = new Function(data + `; return exports;`);
        const result = script(); // Execute the script to get the exports
        resolve(result.world); // Resolve with the world data
    });
}