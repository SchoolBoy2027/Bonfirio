import appStyles from "@/constants/appStyles";
import { Image, View } from "react-native";

const SplashScreen = () => {
    return (
        <View style={appStyles.splashContainer}>
            <Image
                source={require("../../../assets/images/Mighty Coyote Software.png")}
                style={appStyles.splashImage}
                resizeMode="contain"
            />
        </View>
    );
};


export default SplashScreen;