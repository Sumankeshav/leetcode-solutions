function rotate(nums, k) {
  let n = nums.length;
  k = k % n; // Handle cases where k > n
  console.log(k % n);
  // Helper function to reverse a portion of the array
  function reverse(start, end) {
    console.log({ start, end });
    while (start < end) {
      [nums[start], nums[end]] = [nums[end], nums[start]];
      console.log(nums);

      start++;
      end--;
    }
  }
  reverse(0, n - 1);
  reverse(0, k - 1);
  reverse(k, n - 1);

  // Step 1: Reverse the entire array

  // Step 2: Reverse the first k elements

  // Step 3: Reverse the remaining elements
  return nums;
}
let nums = [1, 2, 3, 4, 5, 6, 7];
let k = 4;
console.log("final output", rotate(nums, k));
//   [5, 6, 7, 1, 2, 3, 4]
