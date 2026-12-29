<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（exp6 × spike × pybricks），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: exp6/spike/pybricks -->
# MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™) × SPIKE × Pybricks

> [!WARNING]
> **⚠️ Battery required (not included)**: the EXP6 **only works with its own lithium battery** (**2S 7.4 V** recommended, **XT30** connector; an XT60-to-XT30 adapter cable is included). Motors and LEGO sensors on the EXP6 are powered by this battery, not by the hub; **with only the host cable and no battery, nothing on the EXP6 will work**.

This page covers **Pybricks (Python)** only: how to set it up for the MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™) on SPIKE Prime / Robot Inventor, how to read every value and examples. Use the switcher above to change product, host or software.

## Setup

<!-- setup: _build/guides/software/spike-pybricks.en.md + _build/guides/product/exp6/spike-pybricks.en.md {"product":"MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™)","edition":"SPIKE edition","port":"A","lib":"MBC_exp6_obj_Lib.py","libUrl":"/examples/exp6/spike_beginner/pybricks/MBC_exp6_obj_Lib.py","addr":"","ex1":"ex01_one_turn.py","ex1Url":"/examples/exp6/spike_beginner/pybricks/ex01_one_turn.py","ex1Does":"the motor on expansion port 1 turns one full turn (360 degrees) and the hub display shows the angle; then it turns one full turn back to where it started and the display shows about 0."} -->
<!-- include-fallback -->
> [!NOTE]
> Setup steps for this software are being moved onto this page. Meanwhile see the previous guide: [MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™): Pybricks (Python)](/en/sensors/exp6/spike-pybricks.md).
<!-- /include-fallback -->

## Examples

<!-- examples: en/sensors/exp6/spike-examples.md host=spike sw=pybricks -->

## More questions

- **The hub does not detect the sensor?** Unplug and replug, wait 2 s, try another port. The official app shows it as a colour sensor — that is expected.
- **Can I use the official app and Pybricks on the same hub?** One firmware at a time: Pybricks and the MBC Blocks website need Pybricks firmware, the official app needs LEGO firmware; you can switch back any time with the SPIKE app.

Still stuck? [Contact us](/en/contact.md) with your software and a screenshot of the program.

## Downloads

- [MBC_EXP6_Pybricks_Lib.zip](/downloads/MBC_EXP6_Pybricks_Lib.zip)
- [Pybricks block example ex01_one_turn_block.py](/examples/exp6/spike_beginner/pybricks/ex01_one_turn_block.py)
- [Pybricks block example ex02_three_motors_block.py](/examples/exp6/spike_beginner/pybricks/ex02_three_motors_block.py)
- [Pybricks block example ex03_light_switch_block.py](/examples/exp6/spike_beginner/pybricks/ex03_light_switch_block.py)
- [Pybricks block example ex04_button_motor_block.py](/examples/exp6/spike_beginner/pybricks/ex04_button_motor_block.py)
- [Pybricks block example ex05_square_block.py](/examples/exp6/spike_beginner/pybricks/ex05_square_block.py)
- [Pybricks block example exp6_line8_pd_block.py](/examples/exp6/spike_beginner/pybricks/exp6_line8_pd_block.py)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

