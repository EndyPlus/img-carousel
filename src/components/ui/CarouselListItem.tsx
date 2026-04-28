export const CarouselListItem = ({ data, saved, onSave }) => {
  const { download_url: downloadUrl, author, id } = data;

  return (
    <div onClick={() => onSave(id)}>
      <img
        src={downloadUrl}
        alt={`image by ${author}`}
        style={{
          width: "250px",
          border: `4px ${saved.has(id) ? "blue" : "red"} solid`,
        }}
      />
    </div>
  );
};
