import styles from "./tokens.module.css";

const breadcrumbItemClasses = "inline-flex items-center gap-(--c-breadcrumb-gap)";
const breadcrumbListClasses = `flex flex-wrap items-center gap-(--c-breadcrumb-gap) wrap-break-word text-(length:--c-breadcrumb-text) leading-5 text-muted-foreground ${styles.root}`;

const breadcrumbLinkClasses = "transition-colors hover:text-foreground";
const breadcrumbSeparatorClasses = `[&>svg]:size-(--c-breadcrumb-separator-size) ${styles.root}`;

export {
  breadcrumbItemClasses,
  breadcrumbListClasses,
  breadcrumbLinkClasses,
  breadcrumbSeparatorClasses,
};
