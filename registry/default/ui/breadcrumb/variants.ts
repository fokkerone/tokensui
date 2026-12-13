import styles from "./tokens.module.css";
import local from "./breadcrumb.module.css";

const breadcrumbItemClasses = `inline-flex items-center ${local.item}`;
const breadcrumbListClasses = `flex flex-wrap items-center wrap-break-word leading-5 ${styles.root} ${local.list}`;

const breadcrumbLinkClasses = `transition-colors ${styles.root} ${local.link}`;
const breadcrumbSeparatorClasses = `${styles.root} ${local.separator}`;

export {
  breadcrumbItemClasses,
  breadcrumbListClasses,
  breadcrumbLinkClasses,
  breadcrumbSeparatorClasses,
};
