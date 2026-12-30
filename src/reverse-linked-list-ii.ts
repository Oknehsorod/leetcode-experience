import { ListNode, wrapArrayInListNodes } from './utils/ListNode.ts';

function reverseBetween(
  head: ListNode | null,
  left: number,
  right: number,
): ListNode | null {
  if (!head || left === right) return head;
  const dummy = new ListNode(0, head);

  let prev = dummy;

  for (let i = 0; i < left - 1; i++) {
    prev = prev.next!;
  }

  const curr = prev.next!;

  for (let i = 0; i < right - left; i++) {
    const nextNode = curr.next!;
    curr.next = nextNode.next;
    nextNode.next = prev.next;
    prev.next = nextNode;
  }


  return dummy.next;
}

/*
Time: O(n)
Space: O(1)
*/

reverseBetween(wrapArrayInListNodes([1, 2, 3, 4, 5]), 2, 4);
