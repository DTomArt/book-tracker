import styled from "styled-components";
import { useState } from "react";
import type { Book } from "../sampleBooks";

const Cover = styled.img.attrs({ draggable: false })<{ $loaded: boolean }>`
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 0.2s ease,
    opacity 0.3s ease;
  position: absolute;
  inset: 0;
  opacity: ${({ $loaded }) => ($loaded ? 1 : 0)};
`;

const CoverPlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  font-family: Georgia, serif;
  font-weight: bold;
  line-height: 1.3;
  background:
    linear-gradient(160deg, rgba(255, 255, 255, 0.15), transparent),
    ${({ theme }) => theme.colors.coverPlaceholder};
  color: ${({ theme }) => theme.colors.surface};
`;

function BookCover({
  title,
  imageUrl,
  alt,
}: Pick<Book, "title" | "imageUrl"> & { alt: string }) {
  const [coverStatus, setCoverStatus] = useState<
    "loading" | "loaded" | "failed"
  >("loading");

  return (
    <>
      <CoverPlaceholder aria-hidden={coverStatus !== "failed" || alt === ""}>
        {title}
      </CoverPlaceholder>
      {coverStatus !== "failed" && (
        <Cover
          src={imageUrl}
          alt={alt}
          $loaded={coverStatus === "loaded"}
          loading="lazy"
          onLoad={(event) =>
            setCoverStatus(
              event.currentTarget.naturalWidth <= 1 ? "failed" : "loaded",
            )
          }
          onError={() => setCoverStatus("failed")}
        />
      )}
    </>
  );
}

export default BookCover;
