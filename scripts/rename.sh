#!/bin/bash
# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2020 to 2026 iamsuneeth, Suvam Singh and Floydimus. Credit term: see NOTICE.md

num=1
for file in src/images/hero/*.svg; do
       mv "$file" "src/images/hero/$(printf "%u" $num).svg"
       let num=$num+1
done