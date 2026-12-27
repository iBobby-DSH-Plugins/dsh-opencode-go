// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __name = (target, value, onlyDefault, desc) => onlyDefault && (desc = __getOwnPropDesc(target, "name")) && typeof desc.value != "string" ? target : __defProp(target, "name", {
	value,
	configurable: true
});
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
// src/host/llm/image-policy.ts
const MAX_EDGE = 2e3;
const MAX_BYTES = 3932160;
const SMALL_PIXELS = 65536;
function fits(image) {
	return image.width <= 2e3 && image.height <= 2e3 && image.data.byteLength <= 3932160;
}
function imageTarget({ width, height, bytes }) {
	const scale = Math.min(1, MAX_EDGE / width, MAX_EDGE / height);
	const limit = scale < 1 ? MAX_BYTES : Math.min(bytes, MAX_BYTES);
	return {
		width: Math.max(1, Math.round(width * scale)),
		height: Math.max(1, Math.round(height * scale)),
		maxImageBytes: limit,
		imageTargetBytes: limit
	};
}
export { MAX_BYTES, MAX_EDGE, SMALL_PIXELS, __name, fits, imageTarget };

//# sourceMappingURL=image-policy-ef6fda46.js.map