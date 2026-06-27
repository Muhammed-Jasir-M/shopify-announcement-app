import { useState } from "react";
import { Form, useNavigation } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export const action = async ({ request }) => {
  await authenticate.admin(request);
  return { success: true };
};

export default function Index() {
  const navigation = useNavigation();
  const [announcementText, setAnnouncementText] = useState("");

  const isSaving = navigation.state === "submitting";

  return (
    <s-page heading="Announcement Banner">
      <s-section heading="Banner Settings">
        <s-paragraph>
          Define the message you want to display on your storefront banner.
        </s-paragraph>
        
        <Form method="post" style={{ marginTop: "1.5rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "600px" }}>
            <s-text-field
              name="announcement"
              label="Announcement Text"
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.currentTarget.value)}
              placeholder="e.g. Free shipping on all orders this weekend!"
              autocomplete="off"
            />
            <div>
              <s-button type="submit" {...(isSaving ? { loading: true } : {})}>
                Save
              </s-button>
            </div>
          </div>
        </Form>
      </s-section>
    </s-page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};
