class Solution {
    public boolean searchMatrix(int[][] matrix, int target) {
        int left = 0, right = matrix.length-1, anchor = matrix.length/2;

        while (left <= right){
        System.out.printf("left%d ",left);
        System.out.printf("right%d ",right);
        System.out.printf("anchor%d ",anchor);

            if (matrix[anchor][0] > target){
                right = anchor - 1;
            } else if (matrix[anchor][0] < target){
                left = anchor + 1;
            } else return true;
            anchor = (right + left) / 2;
                  System.out.printf("left%d ",left);
        System.out.printf("right%d ",right);
        System.out.printf("anchor%d ",anchor);
        }
        System.out.println("-----");
        left = 0;
        right = matrix[anchor].length - 1;
        int newAnchor = (right + left) / 2;

        while (left <= right){
        System.out.printf("left%d ",left);
        System.out.printf("right%d ",right);
        System.out.printf("newAnchor%d ",newAnchor);

            if (matrix[anchor][newAnchor] > target){
                right = newAnchor - 1;
            } else if (matrix[anchor][newAnchor] < target){
                left = newAnchor + 1;
            } else return true;
            newAnchor = (right + left) / 2;
                  System.out.printf("left%d ",left);
        System.out.printf("right%d ",right);
        System.out.printf("newAnchor%d ",newAnchor);
        }
        return false;
    }
}
