export const SHOWCASE_QUARY = (lang) => {
  return `query Showcase {
      allShowcases(locale: ${lang}){
        id
        name
      }
    }`;
};
