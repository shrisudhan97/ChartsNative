import React, { ReactElement } from "react";
import {
    View,
    Text
} from "react-native";

import Svg, { Rect, Text as SvgText, Line } from "react-native-svg";

import {
    mergeNativeStyles,
    Style
} from "@mendix/pluggable-widgets-tools";

import { TextStyle, ViewStyle } from "react-native";

export interface CustomStyle extends Style {
    container: ViewStyle;
    title: TextStyle;
}

interface Props {
    chartJson: string;
    style: CustomStyle[];
}

interface Item {
    label: string;
    value: number;
}

interface Chart {
    title: string;
    barColor: string;
    data: Item[];
}

const defaultStyle: CustomStyle = {
    container: {},
    title: {
        fontSize: 20,
        fontWeight: "bold"
    }
};

export function HelloWorld({
    chartJson,
    style
}: Props): ReactElement {

    const styles = mergeNativeStyles(defaultStyle, style);

    let chart: Chart;

    try {
        chart = JSON.parse(chartJson);
    } catch {
        return (
            <View>
                <Text>Invalid JSON</Text>
            </View>
        );
    }

    const max = Math.max(...chart.data.map(x => x.value));

    return (
        <View style={styles.container}>

            <Text style={styles.title}>
                {chart.title}
            </Text>

            <Svg width={320} height={250}>

                <Line
                    x1="30"
                    y1="200"
                    x2="300"
                    y2="200"
                    stroke="black"
                />

                <Line
                    x1="30"
                    y1="20"
                    x2="30"
                    y2="200"
                    stroke="black"
                />

                {chart.data.map((item, index) => {

                    const h = item.value / max * 160;

                    return (
                        <React.Fragment key={index}>

                            <Rect
                                x={45 + index * 60}
                                y={200 - h}
                                width={35}
                                height={h}
                                fill={chart.barColor}
                            />

                            <SvgText
                                x={62 + index * 60}
                                y={218}
                                textAnchor="middle"
                                fontSize="12"
                            >
                                {item.label}
                            </SvgText>

                            <SvgText
                                x={62 + index * 60}
                                y={190 - h}
                                textAnchor="middle"
                                fontSize="12"
                            >
                                {item.value}
                            </SvgText>

                        </React.Fragment>
                    );
                })}

            </Svg>

        </View>
    );
}