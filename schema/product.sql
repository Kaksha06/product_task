Create database product_task;
use product_task;

Create table product_details(
    product_id int primary key auto_increment,
    product_name varchar(100) not null,
    product_description varchar(200),
    brand_name varchar(100),
    category varchar(100),
    subcategory varchar(100),
    status varchar(100)
);

Create table product_pricing(
    sku varchar(100) primary key,
    product_id int not null,
    size varchar(100),
    color varchar(100),
    price int not null,
    discount int not null,
    stock int,
    foreign key (product_id) references product_details(product_id) on delete cascade
);