![GitHub code size in bytes](https://img.shields.io/github/languages/code-size/erenworld/teknetwork.svg)
[![W3C Validation - https://validator.nu/](https://img.shields.io/w3c-validation/default?targetUrl=https%3A%2F%2Fteknetwork.vercel.app%2F&label=w3c%20check)](https://validator.nu/?doc=https%3A%2F%2Fteknetwork.vercel.app%2F)
![GitHub stars](https://img.shields.io/github/stars/erenworld/teknetwork.svg?style=social)

<figure>
  <img src="./webAssets/screenshot-2x.png" alt="Epitech CS Webring">
  <figcaption style="text-align: center; font-style: italic;">
    A webring for Computer Science students and alumni at Epitech. If you're one of us, we welcome you with open arms. Visit our live site <a href="https://teknetwork.vercel.app">here</a>.
  </figcaption>
</figure>

## Joining the Webring

1. Add the webring widget to your website HTML ([template below](#widget-template)). Generally, you should add it to the footer.
2. Fork this repo and add your information to the **BOTTOM** of `webringData[]` in `index.html` following this format:
   ```json
   {
     "name": "Your Name",
     "website": "https://your-website.com",
     "year": "20XX",
     "company": "Your company (or Étudiant)"
   }
   ```
3. Submit a Pull Request! We'll try to review as fast as we can.

👉 Not sure what it should look like? Check the [example pull request](https://github.com/erenworld/teknetwork/pull/1).

## Widget template



Since every website is unique, feel free to style the widget to match your site. We also know that design is hard, so here are some examples to get you started:

#### HTML:

```html
<div style="display: flex; align-items: center; gap: 8px;">
    <a href="https://teknetwork.vercel.app/#your-site-here?nav=prev">←</a>
    <a href="https://teknetwork.vercel.app/" target="_blank">
        <img src="https://teknetwork.vercel.app/icon.black.svg" alt="Epitech CS Webring" style="width: 64px; height: auto; opacity: 0.8;"/>
    </a>
    <a href="https://teknetwork.vercel.app/#your-site-here?nav=next">→</a>
</div>
<!-- Replace 'your-site-here' with your actual site URL -->
```

#### JSX:

```jsx
<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
    <a href='https://teknetwork.vercel.app/#your-site-here?nav=prev'>←</a>
    <a href='https://teknetwork.vercel.app/' target='_blank'>
        <img
            src='https://teknetwork.vercel.app/icon.black.svg'
            alt='Epitech CS Webring'
            style={{ width: '64px', height: 'auto', opacity: 0.8 }}
        />
    </a>
    <a href='https://teknetwork.vercel.app/#your-site-here?nav=next'>→</a>
</div>
// Replace 'your-site-here' with your actual site URL
```

For dark-themed websites, use `icon.white.svg`. Feel free to host the icon locally if you encounter HTTPS issues / styling issues.

## Alternative Icons Sources

- Black: `https://teknetwork.vercel.app/icon.black.svg`
- White: `https://teknetwork.vercel.app/icon.white.svg`
- Blue: `https://teknetwork.vercel.app/icon.blue.svg`

If none of these quite work for you, feel free to make your own. If you're using React, start with [icon.custom.tsx](./icon.custom.tsx).

## Q&A

#### _I'm not in CS. Can I still join?_

> We're honoured that you're interested in us! If you're not in CS, make your own! Webrings are a fantastic way to find new people, and don't take much technical skill to create.

#### _Do you accept alumni and post-grad students?_

> Yep, as long as you studied Computer Science or are currently studying it

#### _What about minors, double degrees (ie CS BBA), etc?_

> 👍

## Credits & Inspiration

This project draws inspiration from the folks at [XXIIVV Webring](https://webring.xxiivv.com/).

Eren Turkoglu maintains the site, so if you see any bugs please open an issue. I'll try to respond as fast as I can 🤞
