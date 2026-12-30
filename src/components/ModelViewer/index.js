import React, {useEffect} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

// Interactive 3D model (drag to rotate) using Google's <model-viewer> web component.
// The library touches `window`, so it is only loaded in the browser.
export default function ModelViewer({src, alt, caption, cameraOrbit, cameraTarget}) {
  const url = useBaseUrl(src);

  useEffect(() => {
    import('@google/model-viewer');
  }, []);

  return (
    <figure className={styles.figure}>
      <model-viewer
        class={styles.viewer}
        src={url}
        alt={alt}
        camera-controls=""
        disable-zoom=""
        touch-action="pan-y"
        autoplay=""
        loading="lazy"
        shadow-intensity="1"
        exposure="0.85"
        environment-image="neutral"
        interaction-prompt="none"
        camera-orbit={cameraOrbit}
        camera-target={cameraTarget}
      />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
