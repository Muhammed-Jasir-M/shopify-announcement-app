import { useState, useEffect } from "react";
import { Form, useNavigation, useLoaderData, useActionData } from "react-router";
import { useAppBridge } from "@shopify/app-bridge-react";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import { getAnnouncement, saveAnnouncement } from "../services/announcement.server";

export const loader = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const metafieldValue = await getAnnouncement(admin);
  return { metafieldValue };
};

export const action = async ({ request }) => {
  const { admin } = await authenticate.admin(request);
  const formData = await request.formData();
  const announcementText = (formData.get("announcement") || "").trim();

  if (!announcementText) {
    return {
      success: false,
      errors: [{ message: "Please enter announcement text." }],
    };
  }

  try {
    const userErrors = await saveAnnouncement(admin, announcementText);

    if (userErrors && userErrors.length > 0) {
      return { success: false, errors: userErrors };
    }

    return { success: true };
  } catch (error) {
    console.error("Error in action handler:", error);
    return { success: false, errors: [{ message: error.message || "An unexpected error occurred." }] };
  }
};

export default function Index() {
  const { metafieldValue } = useLoaderData();
  const actionData = useActionData();
  const shopify = useAppBridge();
  const navigation = useNavigation();
  const [announcementText, setAnnouncementText] = useState(metafieldValue);

  useEffect(() => {
    if (metafieldValue !== undefined) {
      setAnnouncementText(metafieldValue);
    }
  }, [metafieldValue]);

  useEffect(() => {
    if (actionData?.success) {
      shopify.toast.show("Announcement saved and synced!");
    } else if (actionData?.errors) {
      const errMsg = actionData.errors[0]?.message || "Failed to save.";
      shopify.toast.show(errMsg, { isError: true });
    }
  }, [actionData, shopify]);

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
