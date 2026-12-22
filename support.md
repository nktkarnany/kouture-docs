---
title: Kouture theme support
---

[Back to the guide](index.html)

# Support

Most setup questions are answered in the [guide](index.html) and its [questions and answers](index.html).

{% if site.support_script != "" %}
<form class="support-form" data-support-form action="{{ site.support_script }}" method="post">
  <p>Fields marked with * are required. Don't send passwords or customer information.</p>

  <label for="support-name">Your name *</label>
  <input id="support-name" name="name" type="text" autocomplete="name" required maxlength="100">

  <label for="support-email">Email *</label>
  <input id="support-email" name="email" type="email" autocomplete="email" required maxlength="200">

  <label for="support-store">Store address *</label>
  <input id="support-store" name="store" type="text" required maxlength="200" placeholder="your-store.myshopify.com" aria-describedby="support-store-hint">
  <small id="support-store-hint">For example, your-store.myshopify.com</small>

  <label for="support-theme">Theme</label>
  <input id="support-theme" name="theme" type="text" value="Kouture" readonly>

  <label for="support-preset">Preset</label>
  <select id="support-preset" name="preset">
    <option value="">Not sure</option>
    <option>Kouture</option>
    <option>Zari</option>
    <option>Takli</option>
  </select>

  <label for="support-version">Theme version</label>
  <input id="support-version" name="version" type="text" maxlength="20" placeholder="1.0.0" aria-describedby="support-version-hint">
  <small id="support-version-hint">Shown in Online Store, Themes, under the theme name</small>

  <label for="support-page">The page where you see the problem</label>
  <input id="support-page" name="page" type="url" maxlength="500" placeholder="https://your-store.myshopify.com/products/…">

  <label for="support-message">What happened, and what you expected *</label>
  <textarea id="support-message" name="message" rows="7" required maxlength="5000"></textarea>

  <label for="support-attachment">A screenshot or PDF, up to 5 MB</label>
  <input id="support-attachment" name="attachment" type="file" accept="image/png,image/jpeg,image/gif,image/webp,application/pdf">

  <div class="support-form__trap" aria-hidden="true">
    <label for="support-website">Leave this empty</label>
    <input id="support-website" name="website" type="text" tabindex="-1" autocomplete="off">
  </div>
  <input type="hidden" name="back" value="{{ page.url | absolute_url }}">

  <button type="submit">Send</button>
  <p class="support-form__status" data-status role="status" aria-live="polite"></p>
</form>

<div class="support-form__done" data-support-done tabindex="-1" hidden>
  <h2>Thanks, we have your message</h2>
  <p>Your reference is <strong data-reference></strong>. We reply within two business days to <span data-email></span>. An automatic reply is on its way to that address now.</p>
</div>

<script src="{{ '/assets/js/support-form.js' | relative_url }}" defer></script>

If the form doesn't work for you, [open a support request on GitHub](https://github.com/nktkarnany/kouture-docs/issues/new?template=support.yml) instead. It needs a free GitHub account, and requests are public.
{% else %}
[Open a support request](https://github.com/nktkarnany/kouture-docs/issues/new?template=support.yml). It needs a free GitHub account, and requests are public.
{% endif %}

## What to send

- Your store address, such as `your-store.myshopify.com`
- The page where you see the problem
- What you expected, and what happened instead
- A screenshot, and the browser and device you used

Don't send passwords or customer information. If we need to see your store, we'll ask for a collaborator account.

## What support covers

| Included | Not included |
|---|---|
| Questions about the theme's settings and sections | Custom code and design changes |
| Fixes for faults in the theme | Problems caused by apps or edited theme code |
| Help with setting up the product fields | Adding products, photos or text for you |

We reply within two business days. For custom work, the [Shopify Partner Directory](https://www.shopify.com/partners/directory) lists people who can help.
