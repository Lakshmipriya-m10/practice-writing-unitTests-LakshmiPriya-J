
const {addItem, removeItem,  getTotalItems} = require ("../cart.js");
 let cart = [];
//1.Check AddItem
test("Positive addItem test", function() {
     expect(addItem(cart, "apple", 3)).toStrictEqual(["apple", "apple", "apple"]);
});

test("Negative addItem test", function() {
    expect(addItem(cart, "milk", "0")).toBe("Invalid input!");
});

test("Edge Case addItem test", function() {
    expect(addItem("cart", "", -5)).toBe("Invalid input!");
});

//1.Check removeItem

    test("Valid remove item test", () => {
        expect(removeItem(["bread", "onion", "tomato"], "tomato")).toEqual(["bread", "onion"]);
    });

    test("Invalid remove an item test", () => {
        expect(removeItem(["bread", "milk"], "onion")).toEqual(["bread", "milk"]);
    });

    test("Edge case remove item test ", () => {
        expect(removeItem(["bread", "milk", "jam"], "jam")).toEqual(["bread", "milk"]);
    });

//  getTotalItems Test
test("Valid getTotalItems test", function() {
    expect(getTotalItems(cart)).toBe(3);
});

test("Invalid -getTotalItems test ", function() {
    expect(getTotalItems("cart")).toBe("Invalid input!");
});

test("Edge Case -getTotalItems test", function() {
    expect(getTotalItems()).toBe("Invalid input!");
});


