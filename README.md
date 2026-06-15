# DragonBones JavaScript / TypeScript Runtime
[中文 README](./README-zh_CN.md)

## FlatRig 32-bit data-array fork

This fork removes the 65,535-entry offset ceiling from JSON-loaded data. The
object parser stores geometry, frame, and timeline data in 32-bit typed arrays,
while the binary parser keeps reading the original 16-bit `.dbbin` layout for
backward compatibility.

The Pixi 8 runtime still uses 16-bit GPU indices per mesh, so an individual mesh
must remain below 65,536 vertices. Geometry shared across multiple meshes is no
longer limited to that size.

Build and run the regression test with:

```sh
cd Pixi/8.x
npm install
npm run build
npm test
```

## [DragonBones common library](./DragonBones/)
## Highly suggest use [LoongBones](http://www.loongbones.app/) to create animation.

## Supported engines
* [Egret](http://www.egret.com/) - [How to use DragonBones in Egret](./Egret/)
* [PixiJS](http://www.pixijs.com/) - [How to use DragonBones in PixiJS](./Pixi/)
* [Phaser](https://phaser.io/) - [How to use DragonBones in Phaser](./Phaser/)
* [Hilo](http://hiloteam.github.io/) - [How to use DragonBones in Hilo](./Hilo/)
* [Cocos creator](http://www.cocos.com/) - [How to use DragonBones in Cocos creator](./Cocos/)

## To learn more about
* [DragonBones offical website](http://www.loongbones.app/)

## Online demos
[![PerformanceTest](https://dragonbones.github.io/demo/demos.jpg)](https://github.com/DragonBones/Demos)

Copyright (c) 2012-2025 The DragonBones team and other contributors.
