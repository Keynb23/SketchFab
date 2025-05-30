const Sketch = ({ className }) => {
  return (
    <div className={`sketchfab-embed-wrapper ${className}`}>
      <iframe
        title="Cyber Punk City"
        frameBorder="0"
        allow="autoplay; xr-spatial-tracking"
        xr-spatial-tracking
        execution-while-out-of-viewport
        execution-while-not-rendered
        web-share
        src="https://sketchfab.com/models/3f5ce28abde44a5e8940a866b7755126/embed?ui_theme=dark&autostart=1&ui_controls=0&ui_infos=0&ui_inspector=0&ui_stop=0&ui_watermark=0"
      ></iframe>
    </div>
  );
};

export default Sketch;