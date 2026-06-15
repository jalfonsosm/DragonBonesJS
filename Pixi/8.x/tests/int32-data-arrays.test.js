const assert = require("assert");
const path = require("path");

class Display {
    destroy() {}
    addChild() {}
    removeChild() {}
    getChildAt() {}
    getChildByName() {}
}

global.PIXI = {
    VERSION: "8.0.0",
    Container: class extends Display {},
    Sprite: class extends Display {},
    MeshSimple: class extends Display {},
    Texture: class {
        static EMPTY = {};
    },
    Graphics: class extends Display {},
    Rectangle: class {},
    Assets: { loader: { parsers: [] } },
    Ticker: { shared: { add() {}, elapsedMS: 16 } },
    ExtensionType: { LoadParser: "load-parser" },
};

const runtimePath = process.argv[2] || "../out/dragonBones.js";
const dragonBones = require(path.resolve(__dirname, runtimePath));

const vertexCount = 2500;
const vertices = [];
const uvs = [];
for (let i = 0; i < vertexCount; ++i) {
    vertices.push(i, i);
    uvs.push(0, 0);
}

const slots = [];
const skinSlots = [];
for (let i = 0; i < 8; ++i) {
    const slotName = `slot${i}`;
    slots.push({ name: slotName, parent: "root", displayIndex: 0 });
    skinSlots.push({
        name: slotName,
        display: [{
            type: "mesh",
            name: `mesh${i}`,
            path: `mesh${i}`,
            vertices,
            uvs,
            triangles: [0, 1, 2],
        }],
    });
}

const rawData = {
    version: "5.5",
    compatibleVersion: "5.5",
    frameRate: 24,
    name: "int32-offset-regression",
    armature: [{
        type: "Armature",
        frameRate: 24,
        name: "armature",
        aabb: { x: 0, y: 0, width: 0, height: 0 },
        bone: [{ name: "root" }],
        slot: slots,
        skin: [{ name: "default", slot: skinSlots }],
        animation: [],
    }],
};

const data = new dragonBones.ObjectDataParser().parseDragonBonesData(rawData);
assert(data);
assert(data.intArray instanceof Int32Array);
assert(data.frameIntArray instanceof Int32Array);
assert(data.frameArray instanceof Int32Array);
assert(data.timelineArray instanceof Uint32Array);
assert.strictEqual(data.floatArray.length, 80000);
assert(
    data.intArray.includes(70000),
    "the eighth mesh must retain its float-array offset above 65,535"
);

const legacyValue = new Int16Array([40000])[0];
assert.strictEqual(legacyValue, -25536);
assert.strictEqual(
    dragonBones.decodeDataOffset(legacyValue, new Int16Array([legacyValue])),
    40000
);
assert.strictEqual(
    dragonBones.decodeDataOffset(70000, new Int32Array([70000])),
    70000
);

console.log(`32-bit data-array regression passed for ${path.basename(runtimePath)}.`);
