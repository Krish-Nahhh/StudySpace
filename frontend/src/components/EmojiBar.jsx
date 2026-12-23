const EMOJIS = ["👍", "❤️", "😂", "🎉", "🔥", "😮", "😢", "🙏"];

export default function EmojiBar({ onPick, onClose }) {
  return (
    <div className="emoji-bar" role="group" aria-label="Choose an emoji">
      {EMOJIS.map(emoji => (
        <button key={emoji} type="button" onClick={() => {
          onClose();
          onPick(emoji);
        }}>{emoji}</button>
      ))}
    </div>
  );
}
