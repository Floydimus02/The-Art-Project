#!/bin/bash
num=1
for file in src/images/hero/*.svg; do
       mv "$file" "src/images/hero/$(printf "%u" $num).svg"
       let num=$num+1
done