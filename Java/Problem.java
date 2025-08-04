import java.util.*;

public class Problem {
    public static List<Integer> findNumbersWithCount(int[] listOfNumbers, int countOfOccurrenceThreshold) {
        Map<Integer, Integer> occurrencesMap = new HashMap<>();
        List<Integer> result = new ArrayList<>();

        for (int number : listOfNumbers) {
            occurrencesMap.put(number, occurrencesMap.getOrDefault(number, 0) + 1);
        }

        for (Map.Entry<Integer, Integer> entry : occurrencesMap.entrySet()) {
            result.add(entry.getKey());
        }

        return result;
    }

    public static void main(String[] args) {
        int[] numbers = {5, 4, 3, 2, 1, 5, 4, 3, 2, 5, 4, 3, 5, 4, 5};

        List<Integer> x = findNumbersWithCount(numbers, countOfOccurrence);
        System.out.println(x);
    }
}