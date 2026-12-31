const m="k6ntrn-hr.myshopify.com",s="101d52d2b272660c8e45a02e519b660b",y="2026-07",l=`https://${m}/api/${y}/graphql.json`,f=!!s,c=async(t,e={},r)=>{const o=await(await fetch(l,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":s},body:JSON.stringify({query:t,variables:e})})).json();if(o.errors)throw new Error(JSON.stringify(o.errors));return o.data},g=async t=>{var r,n,o;const e=`
    query ProductMedia($handle: String!) {
      product(handle: $handle) {
        media(first: 10) {
          edges {
            node {
              mediaContentType
              ... on Model3d {
                sources {
                  url
                }
              }
            }
          }
        }
      }
    }
  `;try{const i=await(await fetch(l,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":s},body:JSON.stringify({query:e,variables:{handle:t}})})).json();return i.errors?(console.error("Shopify GraphQL Errors:",JSON.stringify(i.errors,null,2)),[]):((o=(n=(r=i.data)==null?void 0:r.product)==null?void 0:n.media)==null?void 0:o.edges.map(h=>h.node))||[]}catch(a){return console.error("Failed to fetch media from Shopify:",a),[]}},S={products:{fetchAll:async(t="it")=>{var e,r;try{const a=await(await fetch(l,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":s,"Accept-Language":t},body:JSON.stringify({query:`
          query Products {
            products(first: 20) {
              edges {
                node {
                  id
                  title
                  handle
                  description
                  availableForSale
                  productType
                  tags
                  variants(first: 1) {
                    edges {
                      node {
                        price {
                          amount
                          currencyCode
                        }
                      }
                    }
                  }
                  images(first: 1) {
                    edges {
                      node {
                        url
                        altText
                      }
                    }
                  }
                  media(first: 20) {
                    edges {
                      node {
                        mediaContentType
                        ... on Model3d {
                          sources {
                            url
                            mimeType
                            format
                          }
                        }
                        previewImage {
                          url
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        `})})).json();return a.errors?(console.error("Shopify Products GraphQL Errors:",JSON.stringify(a.errors,null,2)),[]):((r=(e=a.data)==null?void 0:e.products)==null?void 0:r.edges.map(i=>i.node))||[]}catch(n){return console.error("Error fetching Shopify products:",n),[]}},fetchOne:async(t,e="it")=>{var r;try{const a=await(await fetch(l,{method:"POST",headers:{"Content-Type":"application/json","X-Shopify-Storefront-Access-Token":s,"Accept-Language":e},body:JSON.stringify({query:`
          query Product($handle: String!) {
            product(handle: $handle) {
              id
              title
              handle
              description
              availableForSale
              productType
              tags
              variants(first: 20) {
                edges {
                  node {
                    id
                    title
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
              images(first: 20) {
                edges {
                  node {
                    url
                    src: url
                    altText
                  }
                }
              }
              media(first: 20) {
                edges {
                  node {
                    mediaContentType
                    ... on Model3d {
                      sources {
                        url
                        mimeType
                        format
                      }
                    }
                    previewImage {
                      url
                    }
                  }
                }
              }
            }
          }
        `,variables:{handle:t}})})).json();return a.errors?(console.error("Shopify Product GraphQL Errors:",JSON.stringify(a.errors,null,2)),null):((r=a.data)==null?void 0:r.product)||null}catch(n){return console.error("Error fetching Shopify product:",n),null}}},cart:{create:async t=>{const e=await c(`mutation($lines: [CartLineInput!]) { cartCreate(input: { lines: $lines }) { cart { ${d} } userErrors { message } } }`,{lines:t.map(p)});if(e.cartCreate.userErrors.length||!e.cartCreate.cart)throw new Error("Carrello non creato");return u(e.cartCreate.cart)},fetch:async t=>{const e=await c(`query($id: ID!) { cart(id: $id) { ${d} } }`,{id:t});return e.cart?u(e.cart):null},addLines:async(t,e)=>{const r=await c(`mutation($id: ID!, $lines: [CartLineInput!]!) { cartLinesAdd(cartId: $id, lines: $lines) { cart { ${d} } userErrors { message } } }`,{id:t,lines:e.map(p)});return r.cartLinesAdd.userErrors.length?null:r.cartLinesAdd.cart?u(r.cartLinesAdd.cart):null},updateLine:async(t,e,r)=>{const n=await c(`mutation($id: ID!, $lines: [CartLineUpdateInput!]!) { cartLinesUpdate(cartId: $id, lines: $lines) { cart { ${d} } userErrors { message } } }`,{id:t,lines:[{id:e,quantity:r}]});if(n.cartLinesUpdate.userErrors.length||!n.cartLinesUpdate.cart)throw new Error("Carrello non aggiornato");return u(n.cartLinesUpdate.cart)}}},p=t=>{var e;return{merchandiseId:t.variantId,quantity:t.quantity,...(e=t.attributes)!=null&&e.length?{attributes:t.attributes}:{}}},d=`
  id
  checkoutUrl
  cost { subtotalAmount { amount } totalAmount { amount } }
  lines(first: 100) {
    edges { node {
      id
      quantity
      attributes { key value }
      merchandise { ... on ProductVariant {
        id title
        price { amount }
        image { url }
        product { title }
      } }
    } }
  }
`,u=t=>({id:t.id,webUrl:t.checkoutUrl,subtotalPrice:{amount:t.cost.subtotalAmount.amount},totalPrice:{amount:t.cost.totalAmount.amount},lineItems:t.lines.edges.map(({node:e})=>({id:e.id,title:e.merchandise.product.title,quantity:e.quantity,attributes:e.attributes,variant:{id:e.merchandise.id,title:e.merchandise.title,price:{amount:e.merchandise.price.amount},image:e.merchandise.image?{src:e.merchandise.image.url}:null,product:{title:e.merchandise.product.title}}}))});export{g as f,f as i,S as s};
