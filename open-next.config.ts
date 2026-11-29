import { defineCloudflareConfig } from "@opennextjs/cloudflare"

export default defineCloudflareConfig({
  // For R2 incremental caching, uncomment below after creating an R2 bucket
  // and adding NEXT_INC_CACHE_R2_BUCKET to wrangler.jsonc:
  // See https://opennext.js.org/cloudflare/caching
})
