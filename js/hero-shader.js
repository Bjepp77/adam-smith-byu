// Animated hero background. Loaded by index.html only on desktop with motion allowed.
// Libraries come from the import map in index.html (pinned versions on esm.sh).
import { createElement as h, Component } from 'react';
import { createRoot } from 'react-dom/client';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

const el = document.getElementById('heroShader');

// Any render or WebGL error hides the layer, so the CSS navy shows instead.
class Quiet extends Component {
  constructor(p) { super(p); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { el.classList.remove('on'); }
  render() { return this.state.failed ? null : this.props.children; }
}

// Errors thrown later in the render loop (e.g. a shader compile failure) bypass React,
// so also hide the layer on any uncaught error from the CDN modules.
addEventListener('error', (e) => {
  if (el && String(e.filename || '').startsWith('https://esm.sh/')) { el.classList.remove('on'); el.style.display = 'none'; }
});

if (el) {
  try {
    createRoot(el).render(
      h(Quiet, null,
        h(ShaderGradientCanvas, { style: { position: 'absolute', inset: 0 }, pixelDensity: 1, fov: 45, pointerEvents: 'none', lazyLoad: false },
          h(ShaderGradient, {
            control: 'props',
            type: 'plane',
            animate: 'on',
            uSpeed: 0.08,
            uStrength: 3.2,
            uDensity: 1.3,
            uFrequency: 5.5,
            uAmplitude: 0,
            color1: '#001f3f', // --navy
            color2: '#0a2d55', // deep navy
            color3: '#c95635', // --rust
            positionX: -1.4, positionY: 0, positionZ: 0,
            rotationX: 0, rotationY: 10, rotationZ: 50,
            cAzimuthAngle: 180, cPolarAngle: 90, cDistance: 3.6, cameraZoom: 1,
            lightType: '3d',
            brightness: 1,
            reflection: 0.1,
            grain: 'off',
            wireframe: false,
          })
        )
      )
    );
    setTimeout(() => { if (el.querySelector('canvas')) el.classList.add('on'); }, 400);
  } catch (e) { /* stay on CSS background */ }
}
