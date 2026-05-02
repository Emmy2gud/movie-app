import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'

import React from 'react'
import { Tabs } from 'expo-router'
import { images } from '@/assets/constants/images'
import { icons } from '@/assets/constants/icons'


const TabIcon = ({ focused, icon, title }: { focused: boolean, icon: any, title: string }) => {
    if (focused) {
        return (<>
            <ImageBackground source={images.highlight} className='flex flex-row w-full flex-1 min-h-14 min-w-[112px] mt-4 justify-center items-center rounded-full overflow-hidden'>
                <Image source={icon} className='size-5' tintColor={'#151312'} />
                <Text className='text-secondary text-base font-semibold ml-2'>{title}</Text>
            </ImageBackground>
        </>)
    }
    return (<View className='size-full justify-center mt-4 items-center rounded-full'>
        <Image source={icon} className='size-5' tintColor={'#A8B5DB'} />

    </View>)
}


const _layout = () => {

    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: "100%",
                    height: "100%",
                    justifyContent: "center",
                    paddingTop: 4,
                    paddingHorizontal: 20,
                    alignItems: "center",
                },
                tabBarStyle: {
                    backgroundColor: "#0f0d23",
                    borderRadius: 50,
                    marginHorizontal: 10,
                    marginBottom: 36,
                    height: 50,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '#0f0d23'

                }
            }}
        >
            <Tabs.Screen name="index"
                options={{
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.home} title="Home" />

                    )

                }}
            />
            <Tabs.Screen name="search"
                options={{
                    title: 'Search',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.search} title="Search" />

                    )
                }}
            />
            <Tabs.Screen name="saved"
                options={{
                    title: 'Saved',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.save} title="Saved" />

                    )
                }}
            />
            <Tabs.Screen name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon focused={focused} icon={icons.person} title="Profile" />

                    )
                }}
            />
        </Tabs>)
}

export default _layout

const styles = StyleSheet.create({})