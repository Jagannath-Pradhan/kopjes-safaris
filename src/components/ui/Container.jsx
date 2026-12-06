export default function Container({ as: Tag = "div", className = "", ...props }) {
  return <Tag className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`} {...props} />;
}
