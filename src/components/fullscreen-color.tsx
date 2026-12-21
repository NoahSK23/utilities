'use client';

import { useEffect, useRef, useState } from 'react';
import Section from './section';
import ToolIcon from './tool-icon';

const presets = {
  White: '#ffffff',
  Black: '#000000',
  Gray: '#808080',
  Red: '#ff0000',
  Green: '#00ff00',
  Blue: '#0000ff',
  Cyan: '#00ffff',
  Magenta: '#ff00ff',
  Yellow: '#ffff00',
};

export default function FullscreenColor() {
  const [color, setColor] = useState(presets.White);
  const viewer = useRef<HTMLDialogElement>(null);
  const screen = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleExit() {
      if (!document.fullscreenElement) viewer.current?.close();
    }
    const element = screen.current;
    element?.addEventListener('fullscreenchange', handleExit);
    return () => element?.removeEventListener('fullscreenchange', handleExit);
  }, []);

  async function showColor() {
    viewer.current?.showModal();
    try {
      await screen.current?.requestFullscreen({ navigationUI: 'hide' });
    } catch {
      // The dialog still fills the viewport when fullscreen is unavailable.
    }
  }

  function exit() {
    if (document.fullscreenElement === screen.current) {
      void document.exitFullscreen();
    } else {
      viewer.current?.close();
    }
  }

  return (
    <Section className="form-stack">
      <div className="relative">
        <label className="grid cursor-pointer gap-3">
          <span className="flex items-center justify-between">
            <span className="font-semibold">Choose color</span>
            <span className="font-mono text-sm uppercase">{color}</span>
          </span>
          <span
            className="relative h-[clamp(10rem,35vh,20rem)] rounded-lg border border-(--line) has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-(--accent)"
            style={{ backgroundColor: color }}
          >
            <input
              type="color"
              aria-label="Choose color"
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              value={color}
              onChange={(event) => setColor(event.target.value)}
            />
          </span>
        </label>
        <button
          type="button"
          aria-label="Fullscreen"
          title="Fullscreen"
          className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-lg border border-white/30 bg-black/60 text-white hover:bg-black/80 focus-visible:outline-white"
          onClick={showColor}
        >
          <ToolIcon name="fullscreen" />
        </button>
      </div>
      <fieldset>
        <legend className="mb-3 font-semibold">Preset colors</legend>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-9">
          {Object.entries(presets).map(([name, value]) => (
            <button
              key={name}
              type="button"
              title={name}
              aria-label={name}
              aria-pressed={color === value}
              className="h-11 rounded-md border border-(--line) hover:border-(--ink) aria-pressed:ring-2 aria-pressed:ring-(--accent) aria-pressed:ring-offset-2 aria-pressed:ring-offset-(--surface)"
              style={{ backgroundColor: value }}
              onClick={() => setColor(value)}
            />
          ))}
        </div>
      </fieldset>
      <p className="text-sm text-(--muted)">
        Tap the screen or press Esc to exit fullscreen.
      </p>
      <dialog
        ref={viewer}
        aria-label="Fullscreen color"
        className="fixed inset-0 size-full max-h-none max-w-none p-0"
      >
        <button
          ref={screen}
          type="button"
          aria-label="Exit fullscreen"
          className="block size-full cursor-none outline-none"
          style={{ backgroundColor: color }}
          onClick={exit}
        />
      </dialog>
    </Section>
  );
}
