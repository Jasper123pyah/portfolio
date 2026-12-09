import {lazy, Suspense, useState, type ReactNode} from 'react';
import type {RendererStatus, ShaderName} from 'shadertown';
import type {ShaderCanvasProps} from 'shadertown/react';

// The runtime carries every shader in the catalogue, so it loads after first
// paint. Until it has drawn a frame, the CSS stand-in underneath is the picture.
const Canvas = lazy(async () => {
  const mod = await import('shadertown/react');
  return {default: mod.ShaderCanvas as (props: ShaderCanvasProps) => JSX.Element};
});

type ShaderProps<K extends ShaderName> = Omit<ShaderCanvasProps<K>, 'fallback' | 'className' | 'style' | 'badge'> & {
  /** What is shown while the shader loads, and for good when WebGPU is missing. */
  standIn: ReactNode;
  className?: string;
};

export function Shader<K extends ShaderName>({standIn, className, ...canvas}: ShaderProps<K>) {
  const [status, setStatus] = useState<RendererStatus>('pending');

  return (
    <div className={`shader ${className ?? ''}`} data-status={status}>
      <div className={'shader__stand-in'} aria-hidden={true}>{standIn}</div>
      <Suspense fallback={null}>
        <Canvas
          {...(canvas as ShaderCanvasProps)}
          className={'shader__canvas'}
          badge={false}
          fallback={<span hidden={true}/>}
          onStatusChange={setStatus}
        />
      </Suspense>
    </div>
  );
}
