import dbConnect from "../db.mongodb.server";
import Announcement from "../models/Announcement";

function getGraphQLErrors(responseJson) {
  if (responseJson.errors?.length) {
    return responseJson.errors.map((error) => ({ message: error.message }));
  }
  return null;
}

export async function getAnnouncement(admin) {
  const response = await admin.graphql(
    `#graphql
    query GetAnnouncementMetafield {
      shop {
        metafield(namespace: "my_app", key: "announcement") {
          value
        }
      }
    }`
  );

  const responseJson = await response.json();
  const gqlErrors = getGraphQLErrors(responseJson);
  if (gqlErrors) {
    throw new Error(gqlErrors[0].message);
  }

  return responseJson.data?.shop?.metafield?.value || "";
}

export async function saveAnnouncement(admin, announcementText) {
  const shopQuery = await admin.graphql(
    `#graphql
    query {
      shop {
        id
      }
    }`
  );
  const shopQueryJson = await shopQuery.json();

  const shopQueryErrors = getGraphQLErrors(shopQueryJson);
  if (shopQueryErrors) {
    return shopQueryErrors;
  }

  const shopId = shopQueryJson.data?.shop?.id;
  if (!shopId) {
    return [{ message: "Unable to retrieve Shop ID from Shopify." }];
  }

  const metafieldMutation = await admin.graphql(
    `#graphql
    mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
      metafieldsSet(metafields: $metafields) {
        metafields {
          id
          namespace
          key
          value
        }
        userErrors {
          field
          message
        }
      }
    }`,
    {
      variables: {
        metafields: [
          {
            ownerId: shopId,
            namespace: "my_app",
            key: "announcement",
            value: announcementText,
            type: "single_line_text_field",
          },
        ],
      },
    }
  );

  const mutationJson = await metafieldMutation.json();
  const mutationErrors = getGraphQLErrors(mutationJson);
  if (mutationErrors) {
    return mutationErrors;
  }

  const userErrors = mutationJson.data?.metafieldsSet?.userErrors || [];
  if (userErrors.length > 0) {
    return userErrors;
  }

  await dbConnect();
  await Announcement.create({
    text: announcementText,
  });

  return [];
}
