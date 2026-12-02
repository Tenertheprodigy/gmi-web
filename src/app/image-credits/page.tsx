import { imageCredits } from "@/config/image-credits";
import { PageHero } from "@/components/shared";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Photography Credits",
  "Sources and licences for illustrative photography used by the GMI Agro Solutions Ltd website.",
  "/image-credits",
);
export default function Credits() {
  return (
    <>
      <PageHero
        eyebrow="Photography & attribution"
        title="Inspired by agriculture."
        description="The photographs on this website are illustrative stock imagery. They do not depict company-owned farms, facilities, stock, staff or confirmed trading routes."
      />
      <section className="section">
        <div className="container">
          <p>
            Images are licensed under the linked source licences and are hosted
            locally. Images may be resized and cropped for the website. The palm
            fruit photograph by Tommy Gustaviano Yeza and its cropped or resized
            adaptations are distributed under CC BY-SA 3.0, linked below.
          </p>
          <div className="credit-scroll">
            <table className="credits-table">
              <thead>
                <tr>
                  <th scope="col">Subject</th>
                  <th scope="col">Photographer / source</th>
                  <th scope="col">Licence</th>
                </tr>
              </thead>
              <tbody>
                {imageCredits.map((image) => (
                  <tr key={image.file}>
                    <td>{image.title}</td>
                    <td>
                      <a href={image.source} rel="noreferrer" target="_blank">
                        {image.author}
                      </a>
                    </td>
                    <td>
                      <a href={image.license} rel="noreferrer" target="_blank">
                        View licence
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
