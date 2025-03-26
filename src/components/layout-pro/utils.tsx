import IconFont from "../icon-font";

export function handleMenuTree(tree: any[] | undefined): any {
  if (!Array.isArray(tree)) {
    return null;
  }
  return tree.map((item) => {
    delete item.activeIcon;
    return {
      ...item,
      icon: item.icon && <IconFont type={item.icon} />,
      label: item.name,
      key: item.key,
      children: handleMenuTree(item.children),
    };
  });
}

export function getFirstItem(tree: any[] | undefined) {
  if (!Array.isArray(tree)) {
    return null;
  }
  if (tree[0]?.children) {
    return getFirstItem(tree[0]?.children);
  }
  return tree[0];
}

export function getNode(
  tree: any,
  compare: (item: any) => boolean,
  paths: string[] = [],
): any {
  if (!Array.isArray(tree)) {
    return null;
  }
  for (const item of tree) {
    if (compare(item)) {
      paths.unshift(item.key);
      return item;
    }
    if (item?.children?.length) {
      const i = getNode(item.children, compare, paths);
      if (i) {
        paths.unshift(item.key);
        return i;
      }
    }
  }
  return null;
}
