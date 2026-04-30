import React from "react";

type Props = {
  prompt: string;
};

export default function PromptPanel({ prompt }: Props) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch (error) {
      console.error("Failed to copy prompt:", error);
    }
  };

  return (
    <div className="engine-card prompt-card">
      <div className="prompt-header">
        <div>
          <div className="engine-card-title">ENGINE PROMPT</div>
          <div className="prompt-subtitle">Engine-generated prompt</div>
        </div>

        <button
          type="button"
          className="copy-button"
          onClick={handleCopy}
          aria-label="Copy prompt"
          title="Copy prompt"
        >
          Copy
        </button>
      </div>

      <div className="prompt-box" role="textbox" aria-readonly="true">
        {prompt}
      </div>
    </div>
  );
}
