import { Helmet } from "react-helmet-async";
export default function SEO({ title, description, type, url, isHome }) {
  console.log(isHome);

  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>
        {isHome ? `Alvaro Quevedo | ${title}` : `${title} | Alvaro Quevedo`}
      </title>
      <meta name="description" content={description} />
      {/* End standard metadata tags */}
      {/* Facebook tags */}
      <meta property="og:type" content={type} />
      <meta
        property="og:title"
        content={
          isHome ? `Alvaro Quevedo | ${title}` : `${title} | Alvaro Quevedo`
        }
      />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta
        property="og:image"
        content="https://profile-aq.netlify.app/images/og.png"
      />
      {/* End Facebook tags */}
      {/* Twitter tags */}
      {/* <meta name="twitter:creator" content={name} />
      <meta name="twitter:card" content={type} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} /> */}
      {/* End Twitter tags */}
    </Helmet>
  );
}
