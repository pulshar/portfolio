import { Cloudinary } from "@cloudinary/url-gen";

// Import any actions required for transformations.
import { scale } from "@cloudinary/url-gen/actions/resize";
import { format } from "@cloudinary/url-gen/actions/delivery";
import { auto } from "@cloudinary/url-gen/qualifiers/format";

const useCloudinary = (img, width) => {
  const cld = new Cloudinary({
    cloud: {
      cloudName: img,
    },
  });

  const myImage = cld.image(img);
  const imgCloudinary = myImage
    .resize(scale().width(width))
    .delivery(format(auto()));
  return imgCloudinary;
};
export default useCloudinary;
