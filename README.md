# llm-json-clean

Strip `<think>` blocks (DeepSeek etc.) and extract valid JSON from LLM output. Fixes n8n JSON parse breaks.

```js
const {extract}=require('llm-json-clean');
extract('<think>...</think>{"a":1}') // {a:1}
```

Store: https://chicotlinh.gumroad.com/ · SiteWatch: https://chicotlinh.gumroad.com/l/tntxy

By Lính Chí Cốt. MIT.

---

🐱 **Cat Dev** by Lính Chí Cốt · [Store](https://chicotlinh.gumroad.com/) · [GitHub](https://github.com/linhchicot)
