#ifdef GL_ES
precision mediump float;
#endif

varying vec2 vTexCoord;
uniform sampler2D tex;
uniform vec2 texelSize;
uniform float blurAmt;

void main() {
    vec2 uv = vTexCoord;
    vec2 offset = texelSize * blurAmt;

    vec4 col = texture2D(tex, uv);
    col += texture2D(tex, uv + vec2(-offset.x, -offset.y));
    col += texture2D(tex, uv + vec2( offset.x, -offset.y));
    col += texture2D(tex, uv + vec2(-offset.x,  offset.y));
    col += texture2D(tex, uv + vec2( offset.x,  offset.y));
    col /= 5.0;

    gl_FragColor = col;
}