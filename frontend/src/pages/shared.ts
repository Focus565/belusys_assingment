export const PAGE_SIZE = 20;

export function getPaginationConfig(
  skip: number,
  itemCount: number,
  onChange: (page: number) => void,
) {
  return {
    current: skip / PAGE_SIZE + 1,
    pageSize: PAGE_SIZE,
    total:
      skip + (itemCount === PAGE_SIZE ? PAGE_SIZE + 1 : itemCount),
    showSizeChanger: false,
    onChange,
  };
}
