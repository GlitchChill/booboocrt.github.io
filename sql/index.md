# mysql常用语句

<!--more-->

#### MYSQL增加字段语句
``` mysql
ALTER TABLE table_name ADD COLUMN column_name VARCHAR(100) DEFAULT NULL COMMENT '新加字段' AFTER old_column;
```
{{< admonition type=tip title="语句内容解释"  >}}
- **table_name :** 需要添加字段的表名
- **column_name:** 需要添加的字段名
- **VARCHAR(100):** 字段类型为varchar，长度100
- **DEFAULT NULL:** 默认值NULL
- **COMMENT:** 备注内容
- **AFTER old_column:** 新增字段添加在old_column字段后面
{{< /admonition >}}


### 参考链接
