package com.food.foodservice;

import com.food.foodservice.model.Food;
import com.food.foodservice.repository.FoodRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired
    private FoodRepository foodRepository;

    @Override
    public void run(String... args) throws Exception {
        if (foodRepository.count() == 0) {
            foodRepository.saveAll(Arrays.asList(
                new Food(null, "Cơm tấm sườn bì", "Cơm tấm đặc biệt với sườn nướng", 35000, "RICE"),
                new Food(null, "Phở bò tái", "Phở bò Hà Nội truyền thống", 45000, "NOODLE"),
                new Food(null, "Bún bò Huế", "Bún bò cay nồng chuẩn vị", 40000, "NOODLE"),
                new Food(null, "Trà sữa trân châu", "Trà sữa size L", 25000, "DRINK"),
                new Food(null, "Bánh mì thịt", "Bánh mì Sài Gòn đặc biệt", 20000, "SNACK"),
                new Food(null, "Cà phê sữa đá", "Cà phê Việt Nam đậm đà", 18000, "DRINK")
            ));
            System.out.println("Food data seeded!");
        }
    }
}
