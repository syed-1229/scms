import { IconInbox } from "./Icons";

function EmptyState({ icon: Icon = IconInbox, title = "Nothing here yet", description }) {
  return (
    <div className="empty-state">
      <div className="icon-bubble">
        <Icon />
      </div>
      <h3>{title}</h3>
      {description && <p className="text-sm">{description}</p>}
    </div>
  );
}

export default EmptyState;
