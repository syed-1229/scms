function PageHeader({ title, description, actions }) {
  return (
    <div className="page-header">
      <div>
        <h1>{title}</h1>
        {description && <p className="desc">{description}</p>}
      </div>
      {actions && <div className="flex gap-8">{actions}</div>}
    </div>
  );
}

export default PageHeader;
