/**
 * The MIT License (MIT)
 *
 * Copyright (c) 2012-2025 DragonBones team and other contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of
 * this software and associated documentation files (the "Software"), to deal in
 * the Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
 * the Software, and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
 * FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
 * COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
 * IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

namespace dragonBones {
    /**
     * - The PixiJS texture atlas data.
     * @version DragonBones 3.0
     * @language en_US
     */
    /**
     * - PixiJS 贴图集数据。
     * @version DragonBones 3.0
     * @language zh_CN
     */
    export class PixiTextureAtlasData extends TextureAtlasData {
        public static toString(): string {
            return "[class dragonBones.PixiTextureAtlasData]";
        }

        private _renderTexture: PIXI.TextureSource | null = null; // Initial value.

        protected _onClear(): void {
            super._onClear();

            if (this._renderTexture !== null) {
                // this._renderTexture.dispose();
            }

            this._renderTexture = null;
        }
        /**
         * @inheritDoc
         */
        public createTexture(): TextureData {
            return BaseObject.borrowObject(PixiTextureData);
        }
        /**
         * - The PixiJS texture.
         * @version DragonBones 3.0
         * @language en_US
         */
        /**
         * - PixiJS 贴图。
         * @version DragonBones 3.0
         * @language zh_CN
         */
        public get renderTexture(): PIXI.TextureSource | null {
            return this._renderTexture;
        }
        public set renderTexture(value: PIXI.TextureSource | null) {
            if (this._renderTexture === value) {
                return;
            }

            this._renderTexture = value;

            if (this._renderTexture !== null) {
                for (let k in this.textures) {
                    const textureData = this.textures[k] as PixiTextureData;
                    const region = textureData.region;

                    // `region` width/height are the atlas FOOTPRINT: the rectangle
                    // exactly as the pixels sit in the page image. For a rotated
                    // subtexture the footprint is the logical (unrotated) size with
                    // width/height swapped. Pixi needs `frame` in footprint space so
                    // the UVs sample the correct pixels, but `orig`/`trim` in LOGICAL
                    // space so the sprite quad has the correct un-rotated dimensions.
                    // Pixi does NOT auto-swap `orig` for a rotated texture, so the old
                    // code (frame === orig) drew every rotated region at the wrong
                    // aspect ratio (e.g. a 23x49 arm rendered as 49x23). For
                    // non-rotated regions logical === footprint, so this is a no-op.
                    const logicalWidth = textureData.rotated ? region.height : region.width;
                    const logicalHeight = textureData.rotated ? region.width : region.height;

                    textureData.renderTexture = new PIXI.Texture( {
                        source: this._renderTexture,
                        frame: new PIXI.Rectangle(region.x, region.y, region.width, region.height),
                        orig: new PIXI.Rectangle(region.x, region.y, logicalWidth, logicalHeight),
                        trim: new PIXI.Rectangle(0, 0, logicalWidth, logicalHeight),
                        rotate: textureData.rotated ? 2 : 0
                    });
                }
            }
            else {
                for (let k in this.textures) {
                    const textureData = this.textures[k] as PixiTextureData;
                    textureData.renderTexture = null;
                }
            }
        }
    }
    /**
     * @internal
     */
    export class PixiTextureData extends TextureData {
        public static toString(): string {
            return "[class dragonBones.PixiTextureData]";
        }

        public renderTexture: PIXI.Texture | null = null; // Initial value.

        protected _onClear(): void {
            super._onClear();

            if (this.renderTexture !== null) {
                this.renderTexture.destroy(false);
            }

            this.renderTexture = null;
        }
    }
}